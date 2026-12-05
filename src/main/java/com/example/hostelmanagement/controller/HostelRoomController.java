package com.example.hostelmanagement.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.hostelmanagement.entity.HostelRoom;
import com.example.hostelmanagement.service.HostelRoomService;

@RestController
@RequestMapping("/api/hostel-rooms")
@CrossOrigin(origins = "*")
public class HostelRoomController {

    @Autowired
    private HostelRoomService service;

    @PostMapping
    public HostelRoom addRoom(@RequestBody HostelRoom room) {
        return service.addRoom(room);
    }

    @GetMapping
    public List<HostelRoom> getAllRooms() {
        return service.getAllRooms();
    }

    @GetMapping("/{id}")
    public HostelRoom getRoomById(@PathVariable Long id) {
        return service.getRoomById(id);
    }

    @PutMapping("/{id}")
    public HostelRoom updateRoom(
            @PathVariable Long id,
            @RequestBody HostelRoom room) {

        return service.updateRoom(id, room);
    }

    @DeleteMapping("/{id}")
    public String deleteRoom(@PathVariable Long id) {
        return service.deleteRoom(id);
    }
}