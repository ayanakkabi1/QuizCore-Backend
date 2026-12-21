import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBadRequestResponse, ApiBody, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

class ValidationExampleDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  value!: string;
}

@ApiTags('System')
@Controller()
export class AppController {
  @Get('health')
  @ApiOkResponse({ description: 'Service is running.' })
  health(): { status: string } {
    return { status: 'ok' };
  }

  @Post('validation/echo')
  @ApiBody({ type: ValidationExampleDto })
  @ApiOkResponse({ description: 'Returns the validated value.' })
  @ApiBadRequestResponse({ description: 'The request body failed validation.' })
  echo(@Body() body: ValidationExampleDto): { value: string } {
    return { value: body.value };
  }
}
