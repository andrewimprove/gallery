package com.gallery.showcase.controller;

import com.gallery.showcase.Auth.Config.AuthRequest.AuthRequest;
import com.gallery.showcase.Auth.Config.Service.JwtService;
import com.gallery.showcase.entity.Role;
import com.gallery.showcase.entity.User;
import com.gallery.showcase.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtService jwtService;

    @CrossOrigin(origins = "http://localhost:3000")
    @PostMapping("/register")
    public void saveUserWithEncodePassword(@RequestBody AuthRequest authRequest){
        User user = new User();
        user.setEmail(authRequest.getEmail());
        user.setPassword(passwordEncoder.encode(authRequest.getPassword()));
        user.setRole(Role.ROLE_USER);
        userRepository.save(user);
    }

    @CrossOrigin(origins = "http://localhost:3000")
    @PostMapping("/login")
    public String authenticate(@RequestBody AuthRequest authRequest){
        Authentication authenticate = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(authRequest.getEmail(),
                authRequest.getPassword()));
        if (authenticate.isAuthenticated()){
            String role = authenticate.getAuthorities().iterator().next().getAuthority()
                    .replace("ROLE_", "");
            return jwtService.generateToken(authRequest.getEmail(),role);
        }
        return null;
    }
}
