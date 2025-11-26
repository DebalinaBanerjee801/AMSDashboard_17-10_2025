import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private apiUrl = environment.apiUrl;

  private baseUrl = `${this.apiUrl}/app/Grievance/notifications`;

  constructor(private http: HttpClient) {}

  // Call to get notifications based on logged-in user
  getUserNotifications(userId: number, userTypeId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}?userId=${userId}&userTypeId=${userTypeId}`);
  }

  // Optional: Mark all as read
  markAllAsRead(userId: number, userTypeId: number): Observable<any> {
    console.log('userid_type: ', userId, userTypeId);
    return this.http.put(`${this.baseUrl}/mark-read`, { userId, userTypeId });
  }

  markAsRead(notificationId: number): Observable<any> {
    console.log('notificationId: ', notificationId);
  return this.http.put(`${this.baseUrl}/mark-read/${notificationId}`, {});
}
}
