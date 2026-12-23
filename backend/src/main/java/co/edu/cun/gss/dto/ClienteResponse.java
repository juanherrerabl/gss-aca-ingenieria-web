package co.edu.cun.gss.dto;

import java.time.LocalDateTime;

public record ClienteResponse(
    Long id,
    String nombre,
    String correo,
    String telefono,
    LocalDateTime fechaCreacion
) {}
