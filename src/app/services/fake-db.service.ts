+import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';

@Injectable({
  providedIn: 'root'
})
export class FakeDbService implements InMemoryDbService {
  createDb() {
    const competitions = [
      { id: 1, title: 'AI Innovation', start: '2025-10-09', end: '2025-10-15', status: 'Ongoing' },
      { id: 2, title: 'Web Festa', start: '2025-06-15', end: '2025-06-30', status: 'Ongoing' },
      { id: 3, title: 'Hackathon', start: '2025-05-30', end: '2025-05-31', status: 'Upcoming' }
    ];

    const users = [
      { id: 1, name: 'Israa', college: 'ISET Sfax', email: 'israa@test.com', password: '1234' }
    ];

    return { competitions, users };
  }
}
