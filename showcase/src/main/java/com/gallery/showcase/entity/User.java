package com.gallery.showcase.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Null;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;


@Entity
@Builder
@Getter
@Setter
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, name = "email")
    private String email;

    @Column(name = "password")
    private String password;

    @Column (name= "role")
    @Enumerated(EnumType.STRING)
    private Role role;

    @OneToOne(mappedBy = "user")
    private ForgotPassword forgotPassword;

    public User(Long id, String email, String password, Role role, ForgotPassword forgotPassword) {
        this.id = id;
        this.email = email;
        this.password = password;
        this.role = role;
        this.forgotPassword = forgotPassword;
    }

    public User() {
    }

}

