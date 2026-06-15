package mth.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import mth.models.User;
import mth.repository.UsersRepository;
import mth.service.UsersService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UsersRepository usersRepository;

    @Autowired
    private UsersService usersService;

    // SIGNUP
    @PostMapping("/signup")
    public User signup(@RequestBody User user) {

        return usersRepository.save(user);
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {

        User existingUser = usersService.login(
                user.getEmail(),
                user.getPassword()
        );

        if (existingUser != null) {

            return ResponseEntity.ok(existingUser);

        } else {

            return ResponseEntity.badRequest()
                    .body("Invalid Email or Password");
        }
    }
}