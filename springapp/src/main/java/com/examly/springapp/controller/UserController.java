package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.service.UserService;

@RestController
@RequestMapping("/api/proposal")
public class UserController {
    @Autowired
    private UserService userService;
    

}
