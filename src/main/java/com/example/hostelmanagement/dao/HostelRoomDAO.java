package com.example.hostelmanagement.dao;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import com.example.hostelmanagement.entity.HostelRoom;
import com.example.hostelmanagement.repository.HostelRoomRepository;

@Repository
public class HostelRoomDAO {

    @Autowired
    private HostelRoomRepository repository;

    public HostelRoom save(HostelRoom room) {
        return repository.save(room);
    }

    public List<HostelRoom> findAll() {
        return repository.findAll();
    }

    public Optional<HostelRoom> findById(Long id) {
        return repository.findById(id);
    }

    public HostelRoom update(HostelRoom room) {
        return repository.save(room);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }

    public boolean existsById(Long id) {
        return repository.existsById(id);
    }
}