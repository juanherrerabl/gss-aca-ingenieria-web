package co.edu.cun.gss.dto;

import co.edu.cun.gss.domain.enums.EstadoSolicitud;
import co.edu.cun.gss.domain.enums.PrioridadSolicitud;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record SolicitudRequest(
    @NotBlank(message = "El título es obligatorio")
    @Size(max = 160, message = "El título no puede superar 160 caracteres")
    String titulo,

    @Size(max = 5000, message = "La descripción no puede superar 5000 caracteres")
    String descripcion,

    @NotNull(message = "El estado es obligatorio")
    EstadoSolicitud estado,

    @NotNull(message = "La prioridad es obligatoria")
    PrioridadSolicitud prioridad,

    @NotNull(message = "Debe seleccionar un cliente")
    Long clienteId
) {}
