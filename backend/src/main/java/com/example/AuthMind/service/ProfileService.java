package com.example.AuthMind.service;

import com.example.AuthMind.io.ProfileRequest;
import com.example.AuthMind.io.ProfileResponse;


public interface ProfileService {
    ProfileResponse createprofile (ProfileRequest request);

    ProfileResponse getprofile (String email);

    void sendResetOtp (String email);
    void resetPassword (String email, String otp, String newPassword);

    void sendOtp (String email);
    void verifyOtp (String email, String otp);


}
