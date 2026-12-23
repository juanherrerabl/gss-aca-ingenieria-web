package co.edu.cun.gss.dto;

public record DashboardResponse(
    long totalClientes,
    long totalSolicitudes,
    long abiertas,
    long enProceso,
    long resueltas,
    long canceladas
) {}
