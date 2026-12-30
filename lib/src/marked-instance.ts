import { InjectionToken } from '@angular/core';
import { Marked } from 'marked';

export const MARKED_INSTANCE = new InjectionToken<Marked>('MARKED_INSTANCE');
