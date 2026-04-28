package com.infoequity.service;

import com.infoequity.dto.response.CareerPathResponse;

import java.util.List;

public interface CareerPathService {

    List<CareerPathResponse> getAllCareerPaths();

    CareerPathResponse getCareerPathById(String id);
}
