package co.edu.cun.gss;

import co.edu.cun.gss.domain.enums.EstadoSolicitud;
import co.edu.cun.gss.domain.enums.PrioridadSolicitud;
import co.edu.cun.gss.dto.SolicitudRequest;
import co.edu.cun.gss.exception.RecursoNoEncontradoException;
import co.edu.cun.gss.repository.ClienteRepository;
import co.edu.cun.gss.repository.SolicitudRepository;
import co.edu.cun.gss.service.SolicitudService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class SolicitudServiceTest {

    private SolicitudRepository solicitudRepository;
    private ClienteRepository clienteRepository;
    private SolicitudService service;

    @BeforeEach
    void setUp() {
        solicitudRepository = mock(SolicitudRepository.class);
        clienteRepository = mock(ClienteRepository.class);
        service = new SolicitudService(solicitudRepository, clienteRepository);
    }

    @Test
    void crearSolicitudConClienteInexistenteDebeLanzarNotFound() {
        SolicitudRequest request = new SolicitudRequest(
            "Reparación", "Solicitud de mantenimiento",
            EstadoSolicitud.ABIERTA, PrioridadSolicitud.MEDIA, 300L
        );
        when(clienteRepository.findById(300L)).thenReturn(Optional.empty());

        assertThrows(RecursoNoEncontradoException.class, () -> service.crear(request));
        verify(solicitudRepository, never()).save(any());
    }
}
