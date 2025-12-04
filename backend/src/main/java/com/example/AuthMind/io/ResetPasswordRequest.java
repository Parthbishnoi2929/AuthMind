package com.example.AuthMind.io;

import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@NoArgsConstructor
public class ResetPasswordRequest {

    @NotEmpty(message ="New password is required")
    private String newPassword;
    @NotEmpty(message ="Otp is required")
    private String otp;
    @NotEmpty(message ="Email is required")
    private String email;

    public ResetPasswordRequest(String newPassword, String otp, String email) {
        this.newPassword = newPassword;
        this.otp = otp;
        this.email = email;
    }

    public @NotEmpty(message = "New password is required") String getNewPassword() {
        return newPassword;
    }

    public void setNewPassword(@NotEmpty(message ="New password is required") String newPassword) {
        this.newPassword = newPassword;
    }

    public @NotEmpty(message = "Otp is required") String getOtp() {
        return otp;
    }

    public void setOtp(@NotEmpty(message ="Otp is required") String otp) {
        this.otp = otp;
    }

    public @NotEmpty(message = "Email is required") String getEmail() {
        return email;
    }

    public void setEmail(@NotEmpty(message ="Email is required") String email) {
        this.email = email;
    }
}
