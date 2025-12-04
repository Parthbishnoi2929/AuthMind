package com.example.AuthMind.io;

import jakarta.validation.constraints.*;
import org.aspectj.bridge.IMessage;

public class ProfileRequest {

    @NotBlank(message = "name should not be empty")
    private String name;
    @Email (message = "Enter valid Emali address")
    @NotNull (message = "email should not be empty")
    private String email;
    @Size( min = 6, message = "Password should be of atleat 6 characters")
    private String password;

    public ProfileRequest(String name, String email, String password) {
        this.name = name;
        this.email = email;
        this.password = password;
    }
    public ProfileRequest() {

    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
