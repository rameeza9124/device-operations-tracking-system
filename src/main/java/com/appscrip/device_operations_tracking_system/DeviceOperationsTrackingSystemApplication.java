package com.appscrip.device_operations_tracking_system;
import org.springframework.scheduling.annotation.EnableScheduling;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@EnableScheduling
public class DeviceOperationsTrackingSystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(DeviceOperationsTrackingSystemApplication.class, args);
	}

}
