package com.gallery.showcase.entity;

import lombok.Getter;

import java.util.Set;

@Getter
public enum Role {
    ROLE_ADMIN(Set.of(Permission.PROJECT_ADD,Permission.PROJECT_VIEW_ALL,Permission.PROJECT_VIEW, Permission.PROJECT_DELETE, Permission.PROJECT_UPDATE)),
    ROLE_USER(Set.of(Permission.PROJECT_VIEW,Permission.PROJECT_VIEW_ALL));

    private final Set<Permission> permissions;

    Role(Set<Permission> permissions){
        this.permissions = permissions;
    }
}
