import { ApiProperty } from "@nestjs/swagger";

export class CreateProductDto {
  @ApiProperty({ required: true, example: "Poco" })
  name: string;

  @ApiProperty({ required: true, example: 1000 })
  price: number;
}
