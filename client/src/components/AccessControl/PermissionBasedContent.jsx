import React from "react";
import { useSelector } from "react-redux";

export const PermissionBasedContent = ({ permissions = [], requireAll = false, children }) => {
  const userPermissions = useSelector((state) => state.auth.permissions || []);

  const hasPermission = () => {
    if (requireAll) {
      return permissions.every((perm) => userPermissions.includes(perm));
    } else {
      return permissions.some((perm) => userPermissions.includes(perm));
    }
  };

  if (!hasPermission()) return null; // hide UI if not allowed

  return <>{children}</>;
};
