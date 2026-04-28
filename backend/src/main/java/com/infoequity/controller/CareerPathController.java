package com.infoequity.controller;

import com.infoequity.dto.response.ApiResponse;
import com.infoequity.dto.response.CareerPathResponse;
import com.infoequity.service.CareerPathService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "Career Path", description = "Career path management APIs")
@RestController
@RequestMapping("/api/career-paths")
@RequiredArgsConstructor
public class CareerPathController {

    private final CareerPathService careerPathService;

    @Operation(summary = "List all career paths", description = "Returns a list of all available career paths")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Career paths retrieved successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized")
    })
    @GetMapping
    public ResponseEntity<ApiResponse<List<CareerPathResponse>>> getAllCareerPaths() {
        List<CareerPathResponse> response = careerPathService.getAllCareerPaths();
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @Operation(summary = "Get career path by ID", description = "Returns detailed information about a specific career path")
    @SecurityRequirement(name = "bearerAuth")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Career path found"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthorized"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Career path not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CareerPathResponse>> getCareerPathById(
            @Parameter(description = "Career path ID") @PathVariable String id) {
        CareerPathResponse response = careerPathService.getCareerPathById(id);
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
