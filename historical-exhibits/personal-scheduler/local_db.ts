
import fs from 'fs';
import path from 'path';
import { CalendarEvent } from './calendar';

const DB_PATH = path.join(process.cwd(), 'local_events.json');

export interface LocalEvent extends CalendarEvent {
    id: string;
}

export function getLocalEvents(): LocalEvent[] {
    try {
        if (!fs.existsSync(DB_PATH)) {
            return [];
        }
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (e) {
        console.error("Error reading local DB:", e);
        return [];
    }
}

export function saveLocalEvent(event: CalendarEvent) {
    try {
        const events = getLocalEvents();
        const newEvent = { ...event, id: Math.random().toString(36).substr(2, 9) };
        events.push(newEvent);
        fs.writeFileSync(DB_PATH, JSON.stringify(events, null, 2));
        return true;
    } catch (e) {
        console.error("Error writing local DB:", e);
        return false;
    }
}

export function deleteLocalEvent(id: string): boolean {
    try {
        const events = getLocalEvents();
        const initialLength = events.length;
        const filteredEvents = events.filter(e => e.id !== id);

        if (filteredEvents.length === initialLength) {
            return false; // Not found
        }

        fs.writeFileSync(DB_PATH, JSON.stringify(filteredEvents, null, 2));
        return true;
    } catch (e) {
        console.error("Error deleting from local DB:", e);
        return false;
    }
}
