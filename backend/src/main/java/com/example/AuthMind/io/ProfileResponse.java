package com.example.AuthMind.io;

import lombok.Builder;

@Builder
public class ProfileResponse {

    private String userId;
    private String name;
    private String email;
    private Boolean isAccountVerified;

    public ProfileResponse(String userId, String name, String email, Boolean isAccountVerified) {
        this.userId = userId;
        this.name = name;
        this.email = email;
        this.isAccountVerified = isAccountVerified;
    }
    public ProfileResponse() {
        this.userId = userId;
        this.name = name;
        this.email = email;
        this.isAccountVerified = isAccountVerified;
    }

    public String getId() {
        return userId;
    }

    public void setId(String userId) {
        this.userId = userId;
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

    public Boolean getAccountVerified() {
        return isAccountVerified;
    }

    public void setAccountVerified(Boolean AccountVerified) {
        isAccountVerified = AccountVerified;
    }
}
