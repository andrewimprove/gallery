package com.gallery.showcase.Auth.Config.AuthRequest;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class AuthRequest {
    private String email;
    private String password;

    public AuthRequest(String username, String password){
        this.email = username;
        this.password = password;
    }

    public AuthRequest() {
    }

}
