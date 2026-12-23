package co.edu.cun.gss;

import co.edu.cun.gss.domain.Cliente;
import co.edu.cun.gss.dto.ClienteRequest;
import co.edu.cun.gss.dto.ClienteResponse;
import co.edu.cun.gss.exception.ConflictoNegocioException;
import co.edu.cun.gss.exception.RecursoNoEncontradoException;
import co.edu.cun.gss.repository.ClienteRepository;
import co.edu.cun.gss.repository.SolicitudRepository;
import co.edu.cun.gss.service.ClienteService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class ClienteServiceTest {

    private ClienteRepository clienteRepository;
    private SolicitudRepository solicitudRepository;
    private ClienteService service;

    @BeforeEach
    void setUp() {
        clienteRepository = mock(ClienteRepository.class);
        solicitudRepository = mock(SolicitudRepository.class);
        service = new ClienteService(clienteRepository, solicitudRepository);
    }

    @Test
    void crearClienteValidoDebeRetornarClienteGuardado() {
        ClienteRequest request = new ClienteRequest("Ana Pérez", "ANA@example.com", "3001234567");
        when(clienteRepository.existsByCorreoIgnoreCase(request.correo())).thenReturn(false);
        when(clienteRepository.save(any(Cliente.class))).thenAnswer(invocation -> {
            Cliente cliente = invocation.getArgument(0);
            cliente.setId(1L);
            return cliente;
        });

        ClienteResponse response = service.crear(request);

        assertEquals(1L, response.id());
        assertEquals("ana@example.com", response.correo());
        verify(clienteRepository).save(any(Cliente.class));
    }

    @Test
    void crearClienteConCorreoDuplicadoDebeLanzarConflicto() {
        ClienteRequest request = new ClienteRequest("Ana Pérez", "ana@example.com", null);
        when(clienteRepository.existsByCorreoIgnoreCase(request.correo())).thenReturn(true);

        assertThrows(ConflictoNegocioException.class, () -> service.crear(request));
        verify(clienteRepository, never()).save(any(Cliente.class));
    }

    @Test
    void consultarClienteInexistenteDebeLanzarNotFound() {
        when(clienteRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(RecursoNoEncontradoException.class, () -> service.obtener(99L));
    }

    @Test
    void eliminarClienteConSolicitudesDebeLanzarConflicto() {
        Cliente cliente = new Cliente();
        cliente.setId(7L);
        when(clienteRepository.findById(7L)).thenReturn(Optional.of(cliente));
        when(solicitudRepository.existsByClienteId(7L)).thenReturn(true);

        assertThrows(ConflictoNegocioException.class, () -> service.eliminar(7L));
        verify(clienteRepository, never()).delete(any(Cliente.class));
    }
}
