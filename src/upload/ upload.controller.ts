import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UploadService } from './upload.service';
import { CreateUploadDto } from './dto/create-upload.dto';

@ApiTags('upload')
@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('presigned-url')
  @ApiOperation({ summary: 'Generate Bunny.net TUS presigned URL' })
  @ApiResponse({ status: 201, description: 'Presigned URL created' })
  async createUpload(@Body() dto: CreateUploadDto) {
    return this.uploadService.createPresignedUrl(dto.fileName);
  }
}
