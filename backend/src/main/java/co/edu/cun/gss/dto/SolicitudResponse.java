package co.edu.cun.gss.dto;

import co.edu.cun.gss.domain.enums.EstadoSolicitud;
import co.edu.cun.gss.domain.enums.PrioridadSolicitud;
import java.time.LocalDateTime;

public record SolicitudResponse(
    Long id,
    String titulo,
    String descripcion,
    EstadoSolicitud estado,
    PrioridadSolicitud prioridad,
    Long clienteId,
    String clienteNombre,
    LocalDateTime fechaCreacion,
    LocalDateTime fechaActualizacion
) {}
