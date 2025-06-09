import { ApiProperty } from '@nestjs/swagger';

export class CreateUploadDto {
  @ApiProperty({ example: 'my-video.mp4' })
  fileName: string;
}
