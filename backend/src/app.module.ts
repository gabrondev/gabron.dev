import { Module } from '@nestjs/common';
import { PostModule } from './post/post.module.js';
import { TagModule } from './tag/tag.module.js';

@Module({
  imports: [PostModule, TagModule],
})
export class AppModule {}
