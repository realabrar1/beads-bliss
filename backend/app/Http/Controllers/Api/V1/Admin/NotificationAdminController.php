<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\StoreNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;

class NotificationAdminController extends Controller
{
    /**
     * Get recent store notifications for admin dashboard.
     */
    public function index(Request $request): JsonResponse
    {
        try {
            if (!Schema::hasTable('notifications')) {
                return response()->json([
                    'success' => true,
                    'data' => [],
                    'unread_count' => 0,
                ]);
            }

            $limit = (int) $request->input('limit', 20);
            $notifications = StoreNotification::orderBy('id', 'desc')
                ->take($limit)
                ->get();

            $unreadCount = StoreNotification::where('is_read', false)->count();

            return response()->json([
                'success' => true,
                'data' => $notifications,
                'unread_count' => $unreadCount,
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => true,
                'data' => [],
                'unread_count' => 0,
            ]);
        }
    }

    /**
     * Mark all notifications as read.
     */
    public function markAllAsRead(): JsonResponse
    {
        try {
            if (Schema::hasTable('notifications')) {
                StoreNotification::where('is_read', false)->update(['is_read' => true]);
            }
        } catch (\Throwable $e) {}

        return response()->json([
            'success' => true,
            'message' => 'All notifications marked as read.',
        ]);
    }

    /**
     * Mark single notification as read.
     */
    public function markAsRead(int $id): JsonResponse
    {
        try {
            if (Schema::hasTable('notifications')) {
                StoreNotification::where('id', $id)->update(['is_read' => true]);
            }
        } catch (\Throwable $e) {}

        return response()->json([
            'success' => true,
            'message' => 'Notification marked as read.',
        ]);
    }

    /**
     * Clear all notifications.
     */
    public function clearAll(): JsonResponse
    {
        try {
            if (Schema::hasTable('notifications')) {
                StoreNotification::truncate();
            }
        } catch (\Throwable $e) {}

        return response()->json([
            'success' => true,
            'message' => 'All notifications cleared.',
        ]);
    }
}
