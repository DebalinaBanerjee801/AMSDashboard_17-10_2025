import { SafeHtml } from "@angular/platform-browser";

export interface Menu {
    menuId: number;
    menuName: string;
    routePath: string;
    parentMenuId: number | null;
    svgIcon: string;
    orderNo: number;
    isActive: boolean;
    isVisible: boolean;
    children?: Menu[]; // Optional: for nested menus
    roleAccess: string; // ← add this
}