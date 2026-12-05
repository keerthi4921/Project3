package com.example.hostelmanagement.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hostelmanagement.dao.HostelRoomDAO;
import com.example.hostelmanagement.entity.HostelRoom;

@Service
public class HostelRoomService {

    @Autowired
    private HostelRoomDAO dao;

    public HostelRoom addRoom(HostelRoom room) {
        return dao.save(room);
    }

    public List<HostelRoom> getAllRooms() {
        return dao.findAll();
    }

    public HostelRoom getRoomById(Long id) {
        return dao.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found"));
    }

    public HostelRoom updateRoom(Long id, HostelRoom room) {

        HostelRoom existing = dao.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found"));

        existing.setRoomNumber(room.getRoomNumber());
        existing.setBlockName(room.getBlockName());
        existing.setFloorNumber(room.getFloorNumber());
        existing.setRoomType(room.getRoomType());
        existing.setCapacity(room.getCapacity());
        existing.setOccupiedBeds(room.getOccupiedBeds());
        existing.setMonthlyFee(room.getMonthlyFee());

        return dao.update(existing);
    }

    public String deleteRoom(Long id) {

        if (!dao.existsById(id)) {
            throw new RuntimeException("Room not found");
        }

        dao.deleteById(id);

        return "Hostel room deleted successfully";
    }
}