package com.example.hostelmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.hostelmanagement.entity.HostelRoom;

@Repository
public interface HostelRoomRepository extends JpaRepository<HostelRoom, Long> {

}