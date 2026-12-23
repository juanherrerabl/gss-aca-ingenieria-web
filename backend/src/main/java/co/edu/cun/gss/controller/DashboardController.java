package co.edu.cun.gss.controller;

import co.edu.cun.gss.dto.DashboardResponse;
import co.edu.cun.gss.service.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/resumen")
    public DashboardResponse resumen() {
        return dashboardService.obtenerResumen();
    }
}
