package com.example.AuthMind.service;

import jakarta.mail.internet.MimeMessage;
import jakarta.mail.MessagingException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.context.Context;
import org.thymeleaf.spring6.SpringTemplateEngine;

@Service
@RequiredArgsConstructor
public class EmailService {
    private final JavaMailSender mailSender;
    private final SpringTemplateEngine templateEngine;

    @Value("${spring.mail.properties.mail.smtp.from}")
    private String frommail;

    public void sendSimpleMail(String toEmail, String name) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(frommail);
        message.setTo(toEmail);
        message.setSubject("Welcome to Our Platfrom");
        message.setText("Hello "+name+",\n\nThanks for registering with us.\n\n Regards, \nAuthMind's Team");
        mailSender.send(message);
    }


    public void sendOtpEmail(String toEmail, String otp) throws MessagingException {
            // Thymeleaf Context
            Context context = new Context();
            context.setVariable("email", toEmail);
            context.setVariable("otp", otp);

            String process = templateEngine.process("verify-email", context);

            // Create HTML Email
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true);

            helper.setFrom(frommail);
            helper.setTo(toEmail);
            helper.setSubject("Account Verification OTP");
            helper.setText(process, true);  // HTML = true

            mailSender.send(mimeMessage);

    }
    public void sendResetOtpEmail(String toEmail, String otp) throws MessagingException {
        // Thymeleaf Context
        Context context = new Context();
        context.setVariable("email", toEmail);
        context.setVariable("otp", otp);

        String process = templateEngine.process("password-reset-email", context);

        // Create HTML Email
        MimeMessage mimeMessage = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true);

        helper.setFrom(frommail);
        helper.setTo(toEmail);
        helper.setSubject("Forgot your password?");
        helper.setText(process, true);  // HTML = true

        mailSender.send(mimeMessage);

    }
}

