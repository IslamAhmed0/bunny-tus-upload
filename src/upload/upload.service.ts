import { Injectable } from '@nestjs/common';
import axios from 'axios';
import * as dotenv from 'dotenv';
import {
  PresignedUrlResponse,
  UploadResponse,
} from './interfaces/presigned-url-response.interface';

dotenv.config();

@Injectable()
export class UploadService {
  async createPresignedUrl(fileName: string): Promise<PresignedUrlResponse> {
    const apiKey = process.env.BUNNY_STREAM_API_KEY;
    const libraryId = process.env.BUNNY_STREAM_LIBRARY_ID;

    const { data } = await axios.post<UploadResponse>(
      `https://video.bunnycdn.com/library/${libraryId}/videos`,
      { title: fileName },
      {
        headers: {
          AccessKey: apiKey,
          'Content-Type': 'application/json',
        },
      },
    );

    const videoId = data.guid;
    const uploadUrl = `https://video.bunnycdn.com/tusupload/${videoId}`;

    return { uploadUrl, videoId };
  }
}
