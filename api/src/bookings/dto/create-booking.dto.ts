import {
  IsInt,
  IsDateString,
  Min,
} from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  @Min(1)
  spaceId: number;

  @IsDateString()
  startTime: string;

  @IsDateString()
  endTime: string;
}