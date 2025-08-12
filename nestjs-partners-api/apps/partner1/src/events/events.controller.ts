/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  BadRequestException,
  InternalServerErrorException,
  UseGuards,
} from '@nestjs/common';
import { EventsService } from '@app/core/events/events.service';
import { CreateEventRequest } from './request/create-event.request';
import { UpdateEventRequest } from './request/update-event.request';
import { ReserveSpotRequest } from './request/reserve-spot.request';
import { AuthGuard } from '@app/core/auth/auth.guard';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post()
  async create(@Body() createEventRequest: CreateEventRequest) {
    try {
      return await this.eventsService.create(createEventRequest);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  @Get()
  findAll() {
    return this.eventsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.eventsService.findOne(id);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateEventRequest: UpdateEventRequest,
  ) {
    try {
      return await this.eventsService.update(id, updateEventRequest);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  @HttpCode(204)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      return await this.eventsService.remove(id);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  @UseGuards(AuthGuard)
  @Post(':id/reserve')
  async reserveSpots(
    @Body() reserveRequest: ReserveSpotRequest,
    @Param('id') eventId: string,
  ) {
    try {
      const tickets = await this.eventsService.reserveSpot({
        ...reserveRequest,
        eventId,
      });
      return {
        message: 'Spots reserved successfully',
        tickets,
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  private handleError(error: unknown) {
    if (error instanceof Error) {
      return new BadRequestException(error.message);
    }
    return new InternalServerErrorException('Erro inesperado');
  }
}
