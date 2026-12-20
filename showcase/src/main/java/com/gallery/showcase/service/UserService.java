package com.gallery.showcase.service;

import com.gallery.showcase.repository.UserRepository;
import com.gallery.showcase.entity.User;
import org.jspecify.annotations.NonNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    public User getUserFromUserName(String email){
        return userRepository.findByEmail(email)
                .orElseThrow(()->new UsernameNotFoundException("username not found"));
    }


    @Override
    public UserDetails loadUserByUsername(@NonNull String email) throws UsernameNotFoundException {
       User user = getUserFromUserName(email);
       List<SimpleGrantedAuthority> authorities = new ArrayList<>();
       authorities.add(new SimpleGrantedAuthority(user.getRole().name()));

       user.getRole().getPermissions().forEach(permission ->
               authorities.add(new SimpleGrantedAuthority(permission.name())
               ));

       return org.springframework.security.core.userdetails.User.
               builder().username(user.getEmail())
               .password(user.getPassword())
               .authorities(authorities)
               .build();
    }
}
