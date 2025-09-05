import { RecordingSession, NotificationPayload, APIResponse } from '../types';

/**
 * Service for managing audio/video recording and emergency alerts
 */
class RecordingService {
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private stream: MediaStream | null = null;

  /**
   * Start recording audio/video
   */
  async startRecording(
    userId: string,
    options: {
      video?: boolean;
      audio?: boolean;
      location?: { latitude: number; longitude: number };
    } = { video: true, audio: true }
  ): Promise<APIResponse<RecordingSession>> {
    try {
      // Request media permissions
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: options.video,
        audio: options.audio,
      });

      // Create MediaRecorder
      this.mediaRecorder = new MediaRecorder(this.stream, {
        mimeType: this.getSupportedMimeType(),
      });

      this.recordedChunks = [];

      // Handle data available
      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.recordedChunks.push(event.data);
        }
      };

      // Start recording
      this.mediaRecorder.start(1000); // Collect data every second

      const session: RecordingSession = {
        id: `recording_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId,
        startTime: new Date(),
        status: 'recording',
        location: options.location,
        alertsSent: false,
        metadata: {
          hasVideo: options.video,
          hasAudio: options.audio,
        },
      };

      return {
        success: true,
        data: session,
      };
    } catch (error) {
      console.error('Error starting recording:', error);
      return {
        success: false,
        error: 'Failed to start recording. Please check camera/microphone permissions.',
      };
    }
  }

  /**
   * Stop recording and save file
   */
  async stopRecording(): Promise<APIResponse<{ fileURL: string; duration: number }>> {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') {
        resolve({
          success: false,
          error: 'No active recording to stop',
        });
        return;
      }

      this.mediaRecorder.onstop = async () => {
        try {
          // Create blob from recorded chunks
          const blob = new Blob(this.recordedChunks, {
            type: this.getSupportedMimeType(),
          });

          // Create object URL for the recording
          const fileURL = URL.createObjectURL(blob);

          // Calculate duration (approximate)
          const duration = Math.floor(blob.size / 16000); // Rough estimate

          // Clean up
          this.cleanup();

          resolve({
            success: true,
            data: { fileURL, duration },
          });
        } catch (error) {
          console.error('Error processing recording:', error);
          resolve({
            success: false,
            error: 'Failed to process recording',
          });
        }
      };

      this.mediaRecorder.stop();
    });
  }

  /**
   * Send emergency alert to trusted contacts
   */
  async sendEmergencyAlert(
    userId: string,
    trustedContacts: Array<{ name: string; phoneNumber: string }>,
    location?: { latitude: number; longitude: number; address?: string }
  ): Promise<APIResponse<{ alertsSent: number }>> {
    try {
      const payload: NotificationPayload = {
        type: 'emergency',
        userId,
        message: 'Emergency alert: User has activated SOS during a police interaction',
        location,
        timestamp: new Date(),
        metadata: {
          trustedContacts: trustedContacts.length,
        },
      };

      // In a real implementation, this would send SMS/calls via Twilio or similar service
      // For demo purposes, we'll simulate the alert
      console.log('Emergency alert sent:', payload);

      // Simulate sending alerts to all trusted contacts
      const alertPromises = trustedContacts.map(async (contact) => {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 100));
        console.log(`Alert sent to ${contact.name} at ${contact.phoneNumber}`);
        return true;
      });

      await Promise.all(alertPromises);

      return {
        success: true,
        data: { alertsSent: trustedContacts.length },
      };
    } catch (error) {
      console.error('Error sending emergency alert:', error);
      return {
        success: false,
        error: 'Failed to send emergency alerts',
      };
    }
  }

  /**
   * Get current location
   */
  async getCurrentLocation(): Promise<APIResponse<{ latitude: number; longitude: number; address?: string }>> {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve({
          success: false,
          error: 'Geolocation is not supported by this browser',
        });
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          
          try {
            // Reverse geocoding to get address (in real app, use Google Maps API or similar)
            const address = await this.reverseGeocode(latitude, longitude);
            
            resolve({
              success: true,
              data: { latitude, longitude, address },
            });
          } catch (error) {
            resolve({
              success: true,
              data: { latitude, longitude },
            });
          }
        },
        (error) => {
          console.error('Geolocation error:', error);
          resolve({
            success: false,
            error: 'Failed to get current location',
          });
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });
  }

  /**
   * Upload recording to cloud storage (Pinata/IPFS)
   */
  async uploadRecording(blob: Blob, filename: string): Promise<APIResponse<{ ipfsHash: string; url: string }>> {
    try {
      // In a real implementation, this would upload to Pinata or similar IPFS service
      // For demo purposes, we'll simulate the upload
      
      const formData = new FormData();
      formData.append('file', blob, filename);

      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const mockHash = `Qm${Math.random().toString(36).substr(2, 44)}`;
      const mockUrl = `https://gateway.pinata.cloud/ipfs/${mockHash}`;

      return {
        success: true,
        data: {
          ipfsHash: mockHash,
          url: mockUrl,
        },
      };
    } catch (error) {
      console.error('Error uploading recording:', error);
      return {
        success: false,
        error: 'Failed to upload recording',
      };
    }
  }

  /**
   * Check if recording is supported
   */
  isRecordingSupported(): boolean {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }

  /**
   * Get supported MIME type for recording
   */
  private getSupportedMimeType(): string {
    const types = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
      'video/mp4',
    ];

    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    }

    return 'video/webm'; // Fallback
  }

  /**
   * Clean up recording resources
   */
  private cleanup(): void {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    this.mediaRecorder = null;
    this.recordedChunks = [];
  }

  /**
   * Reverse geocoding (mock implementation)
   */
  private async reverseGeocode(lat: number, lng: number): Promise<string> {
    // In a real implementation, use Google Maps Geocoding API or similar
    // For demo purposes, return a mock address
    return `${Math.floor(Math.random() * 9999)} Main St, City, State ${Math.floor(Math.random() * 99999)}`;
  }

  /**
   * Get recording status
   */
  getRecordingStatus(): 'inactive' | 'recording' | 'paused' {
    if (!this.mediaRecorder) return 'inactive';
    return this.mediaRecorder.state as 'inactive' | 'recording' | 'paused';
  }

  /**
   * Pause recording
   */
  pauseRecording(): boolean {
    if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
      this.mediaRecorder.pause();
      return true;
    }
    return false;
  }

  /**
   * Resume recording
   */
  resumeRecording(): boolean {
    if (this.mediaRecorder && this.mediaRecorder.state === 'paused') {
      this.mediaRecorder.resume();
      return true;
    }
    return false;
  }
}

export const recordingService = new RecordingService();
