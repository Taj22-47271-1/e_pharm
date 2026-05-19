import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('suppliers')
  getAllSuppliers() {
    return this.usersService.getAllSuppliers();
  }

  @Post('suppliers')
  createSupplierUser(@Body() body: any) {
    return this.usersService.createSupplierUser(body);
  }

  @Delete('suppliers/:id')
  deleteSupplier(@Param('id') id: string) {
    return this.usersService.deleteSupplier(Number(id));
  }
}