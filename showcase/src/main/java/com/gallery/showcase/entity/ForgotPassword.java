package com.gallery.showcase.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;

import java.util.Date;

@Getter
@Entity
@Builder
public class ForgotPassword {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer forgetPasswordId;

    @Column(nullable = false)
    private Integer otp;

    @Column(nullable = false)
    private Date expirationTime;

    @OneToOne
    private User user;

    public ForgotPassword(Integer forgetPasswordId, Integer otp, Date expirationTime, User user) {
        this.forgetPasswordId = forgetPasswordId;
        this.otp = otp;
        this.expirationTime = expirationTime;
        this.user = user;
    }

    public ForgotPassword() {
    }

}
