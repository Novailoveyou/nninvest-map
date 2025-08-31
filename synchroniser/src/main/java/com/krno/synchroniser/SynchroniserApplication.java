package com.krno.synchroniser;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@SpringBootApplication
@EnableMongoRepositories
@EnableConfigurationProperties
public class SynchroniserApplication implements CommandLineRunner {

	@Autowired
	Syncroniser syncroniser;

	public static void main(String[] args) {
		SpringApplication.run(SynchroniserApplication.class, args);
	}

	@Override
	public void run(String... args) throws Exception {
		syncroniser.start();
	}


}
