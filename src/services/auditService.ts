import { auditRepository } from "../repositories/auditRepository";
import { ActivityLog } from "../domain/models";

export const auditService = {
  logAction: async (
    userId: string,
    userName: string,
    action: string,
    entityType: ActivityLog['entityType'],
    entityId: string,
    details: string
  ) => {
    try {
      await auditRepository.createLog({
        userId,
        userName,
        action,
        entityType,
        entityId,
        details
      });
    } catch (error) {
      console.error("Failed to log audit action", error);
    }
  },
  
  getLogs: async (page: number, limit: number, filters?: any) => {
    return auditRepository.getLogs(page, limit, filters);
  }
};
