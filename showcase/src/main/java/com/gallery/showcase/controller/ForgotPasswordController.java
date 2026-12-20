package com.gallery.showcase.controller;


import com.gallery.showcase.entity.ForgotPassword;
import com.gallery.showcase.utils.ChangePassword;
import com.gallery.showcase.utils.MailBody;
import com.gallery.showcase.entity.User;
import com.gallery.showcase.repository.ForgotPasswordRepository;
import com.gallery.showcase.repository.UserRepository;
import com.gallery.showcase.service.EmailService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.Date;
import java.util.Objects;
import java.util.Random;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/forgotPassword")
public class ForgotPasswordController {

    private final UserRepository userRepository;
    private final EmailService emailService;
    private final ForgotPasswordRepository forgotPasswordRepository;
    private final PasswordEncoder passwordEncoder;

    public ForgotPasswordController(UserRepository userRepository, EmailService emailService, ForgotPasswordRepository forgotPasswordRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.emailService = emailService;
        this.forgotPasswordRepository = forgotPasswordRepository;
        this.passwordEncoder = passwordEncoder;
    }

    //One time password generation function
    @CrossOrigin(origins = "http://localhost:3000")
    @PostMapping("/verifyMail/{email}")
    public ResponseEntity<String> verifyEmail(@PathVariable String email){
        User user =userRepository.findByEmail(email).orElseThrow(()
        ->new UsernameNotFoundException("Please provide valid email"));

        int otp = otpGenerator();

        //Mail body to be sent
        MailBody mailBody = MailBody.builder().to(email).
                text("This is the OTP for your Forgot Password request" + otp)
                .subject("OTP Forgot Password Request ")
                .build();

        //Forgot password functionality
        ForgotPassword fp = ForgotPassword.builder()
                .otp(otp)
                .expirationTime(new Date(System.currentTimeMillis() + 70 * 1000))
                .user(user)
                .build();

        emailService.sendEmail(mailBody);

        ForgotPassword oldFp = user.getForgotPassword();
        if (forgotPasswordRepository.findByUser(user).isPresent()){
            user.setForgotPassword(null);
            forgotPasswordRepository.deleteById(oldFp.getForgetPasswordId());
        }
        forgotPasswordRepository.save(fp);

        return ResponseEntity.ok("Email sent for verification purposes");
    }

    @CrossOrigin(origins = "http://localhost:3000")
    @PostMapping("/verifyOtp/{otp}/{email}")
    public ResponseEntity<String> verifyOtp(@PathVariable Integer otp, @PathVariable String email){
        User user =userRepository.findByEmail(email).orElseThrow(()
                ->new UsernameNotFoundException("Please provide valid email"));

        ForgotPassword fp = forgotPasswordRepository.
                findByOtpAndUser(otp, user).orElseThrow(()-> new RuntimeException("Invalid OTP" + email));

        if (fp.getExpirationTime().before(Date.from(Instant.now()))){
            forgotPasswordRepository.deleteById(fp.getForgetPasswordId());

            return new ResponseEntity<>("OTP has expired" , HttpStatus.EXPECTATION_FAILED);
        }

        return ResponseEntity.ok("OTP verified");
    }

    @CrossOrigin(origins = "http://localhost:3000")
    @PostMapping("/changePassword/{email}")
    public ResponseEntity<String> changePasswordHandler(@RequestBody ChangePassword changePassword, @PathVariable String email){
        if (!Objects.equals(changePassword.password(),changePassword.repeatPassword())){
            return new ResponseEntity<>("Please enter the password again", HttpStatus.EXPECTATION_FAILED);
        }
        String encodePassword = passwordEncoder.encode(changePassword.password());
        userRepository.updatePassword(email,encodePassword);

        return ResponseEntity.ok("Password has been changed");
    }

    private Integer otpGenerator(){
        Random random = new Random();
        return random.nextInt(100_000,999_999);
    }
}
