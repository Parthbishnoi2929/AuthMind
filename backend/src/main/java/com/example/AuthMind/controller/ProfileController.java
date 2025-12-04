package com.example.AuthMind.controller;

import com.example.AuthMind.io.ProfileRequest;
import com.example.AuthMind.io.ProfileResponse;
import com.example.AuthMind.service.EmailService;
import com.example.AuthMind.service.ProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Profile;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.CurrentSecurityContext;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1.0")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;
    private final EmailService emailService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ProfileResponse register(@Valid @RequestBody ProfileRequest request) {
        ProfileResponse response = profileService.createprofile(request);
        emailService.sendSimpleMail(response.getEmail() , response.getName());
        return response;
        //TODO; send mail

    }
    @GetMapping("/profile")
    public ProfileResponse getProfile(@CurrentSecurityContext(expression = "authentication?.name") String email) {
        return profileService.getprofile(email);
    }
}
