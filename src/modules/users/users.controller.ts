import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseUUIDPipe,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { RolesGuard } from '../auth/guards/roles/roles.guard';
import { Roles } from 'src/common/decorators/user-roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@ApiTags('Users')
@ApiBearerAuth('access-token')
@Controller('users')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Roles([UserRole.ADMIN])
  @ApiOperation({ summary: 'Create a new user' })
  @ApiCreatedResponse({ description: 'User created' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiConflictResponse({ description: 'User with this email already exists (409)' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @Roles([UserRole.ADMIN])
  @ApiOperation({ summary: 'Get all users' })
  @ApiOkResponse({ description: 'List of users' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @Roles([UserRole.ADMIN])
  @ApiOperation({ summary: 'Get user by id' })
  @ApiOkResponse({ description: 'User:' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'User not found (404)' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.findOneById(id);
  }

  @Patch(':id')
  @Roles([UserRole.ADMIN])
  @ApiOperation({ summary: 'Update user by id' })
  @ApiOkResponse({ description: 'User updated' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'User not found (404)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @Roles([UserRole.ADMIN])
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete user by id' })
  @ApiNoContentResponse({ description: 'User deleted' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'User not found (404)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.remove(id);
  }
}
