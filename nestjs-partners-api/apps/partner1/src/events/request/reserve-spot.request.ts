import { TicketKind } from 'generated/prisma';

export class ReserveSpotRequest {
  spots: string[]; //['A1', 'A2']
  ticket_kind: TicketKind;
  email: string;
}
