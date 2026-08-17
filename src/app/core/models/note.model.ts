import { Label } from './label.model';
import { Collaborator } from './collaborator.model';
import { Reminder } from './reminder.model';

export interface Note {

  id: number;

  title: string;

  description: string;

  color: string;

  pinned: boolean;

  archived: boolean;

  trashed: boolean;

  ownerId: number;

  ownerEmail: string;

  labels?: Label[];

  collaborators?: Collaborator[];

  reminders?: Reminder[];

  createdAt: string;

  updatedAt: string;

}