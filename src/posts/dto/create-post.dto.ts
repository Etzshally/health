import { IsString, IsUUID, Length } from 'class-validator';

export class CreatePostDto {
  @IsString()
  @Length(1, 255)
  title: string;

  @IsString()
  @Length(1, 10000)
  content: string;

  @IsUUID()
  authorId: string;
}
