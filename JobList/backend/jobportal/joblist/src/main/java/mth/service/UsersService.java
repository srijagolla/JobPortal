package mth.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import mth.models.User;
import mth.repository.UsersRepository;

@Service
public class UsersService {

    @Autowired
    private UsersRepository usersRepository;

    public User login(String email, String password) {

        User user = usersRepository.findByEmail(email);

        if (user != null && user.getPassword().equals(password)) {

            return user;
        }

        return null;
    }
}