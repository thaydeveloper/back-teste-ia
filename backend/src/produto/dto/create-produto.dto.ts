import { IsString, IsNotEmpty, IsNumber, IsOptional, Min, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProdutoDto {
  @ApiProperty({ example: 'Smartphone Samsung Galaxy', description: 'Nome do produto' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nome: string;

  @ApiProperty({ example: 'Smartphone com 128GB de armazenamento', description: 'Descrição do produto', required: false })
  @IsString()
  @IsOptional()
  descricao?: string;

  @ApiProperty({ example: 1299.99, description: 'Preço do produto' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  preco: number;

  @ApiProperty({ example: 'Eletrônicos', description: 'Categoria do produto' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  categoria: string;
}