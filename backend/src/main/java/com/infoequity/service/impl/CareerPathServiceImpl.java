package com.infoequity.service.impl;

import com.infoequity.dto.response.CareerPathResponse;
import com.infoequity.dto.mapper.CareerPathMapper;
import com.infoequity.entity.mongo.CareerPath;
import com.infoequity.exception.ResourceNotFoundException;
import com.infoequity.repository.CareerPathRepository;
import com.infoequity.service.CareerPathService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class CareerPathServiceImpl implements CareerPathService {

    private final CareerPathRepository careerPathRepository;
    private final CareerPathMapper careerPathMapper;

    @Override
    @Cacheable(value = "career-paths", unless = "#result == null || #result.isEmpty()")
    public List<CareerPathResponse> getAllCareerPaths() {
        List<CareerPath> careerPaths = careerPathRepository.findAll();
        return careerPaths.stream()
                .map(careerPathMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Cacheable(value = "career-path", key = "#id", unless = "#result == null")
    public CareerPathResponse getCareerPathById(String id) {
        CareerPath careerPath = careerPathRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("CareerPath", "id", id));
        return careerPathMapper.toResponse(careerPath);
    }
}
