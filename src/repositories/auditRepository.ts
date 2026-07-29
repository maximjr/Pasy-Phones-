import { ActivityLog } from "../domain/models";

export interface IAuditRepository {
  getLogs(page: number, limit: number, filters?: any): Promise<{ data: ActivityLog[], total: number, hasMore: boolean }>;
  createLog(log: Omit<ActivityLog, "id" | "timestamp">): Promise<ActivityLog>;
}

let mockLogs: ActivityLog[] = [
  {
    id: "log-1",
    userId: "admin-1",
    userName: "Super Admin",
    action: "system_init",
    entityType: "settings",
    entityId: "system",
    details: "System initialized",
    timestamp: new Date(Date.now() - 86400000) // 1 day ago
  }
];

export class MockAuditRepository implements IAuditRepository {
  async getLogs(page: number, limit: number, filters?: any): Promise<{ data: ActivityLog[], total: number, hasMore: boolean }> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let filteredLogs = [...mockLogs];
    
    if (filters?.entityType) {
      filteredLogs = filteredLogs.filter(log => log.entityType === filters.entityType);
    }
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filteredLogs = filteredLogs.filter(log => 
        log.action.toLowerCase().includes(search) || 
        log.details.toLowerCase().includes(search) ||
        log.userName.toLowerCase().includes(search)
      );
    }

    const sortedLogs = filteredLogs.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    return {
      data: sortedLogs.slice(startIndex, endIndex),
      total: sortedLogs.length,
      hasMore: endIndex < sortedLogs.length
    };
  }

  async createLog(log: Omit<ActivityLog, "id" | "timestamp">): Promise<ActivityLog> {
    const newLog: ActivityLog = {
      ...log,
      id: `log_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date()
    };
    mockLogs.push(newLog);
    return newLog;
  }
}

export const auditRepository = new MockAuditRepository();
