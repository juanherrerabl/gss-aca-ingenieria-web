package co.edu.cun.gss.service;

import co.edu.cun.gss.domain.Cliente;
import co.edu.cun.gss.dto.ClienteRequest;
import co.edu.cun.gss.dto.ClienteResponse;
import co.edu.cun.gss.exception.ConflictoNegocioException;
import co.edu.cun.gss.exception.RecursoNoEncontradoException;
import co.edu.cun.gss.repository.ClienteRepository;
import co.edu.cun.gss.repository.SolicitudRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class ClienteService {

    private final ClienteRepository clienteRepository;
    private final SolicitudRepository solicitudRepository;

    public ClienteService(ClienteRepository clienteRepository, SolicitudRepository solicitudRepository) {
        this.clienteRepository = clienteRepository;
        this.solicitudRepository = solicitudRepository;
    }

    @Transactional(readOnly = true)
    public List<ClienteResponse> listar() {
        return clienteRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ClienteResponse obtener(Long id) {
        return toResponse(buscarEntidad(id));
    }

    public ClienteResponse crear(ClienteRequest request) {
        if (clienteRepository.existsByCorreoIgnoreCase(request.correo())) {
            throw new ConflictoNegocioException("Ya existe un cliente con ese correo");
        }
        Cliente cliente = new Cliente();
        aplicar(cliente, request);
        return toResponse(clienteRepository.save(cliente));
    }

    public ClienteResponse actualizar(Long id, ClienteRequest request) {
        Cliente cliente = buscarEntidad(id);
        if (clienteRepository.existsByCorreoIgnoreCaseAndIdNot(request.correo(), id)) {
            throw new ConflictoNegocioException("Otro cliente ya utiliza ese correo");
        }
        aplicar(cliente, request);
        return toResponse(clienteRepository.save(cliente));
    }

    public void eliminar(Long id) {
        Cliente cliente = buscarEntidad(id);
        if (solicitudRepository.existsByClienteId(id)) {
            throw new ConflictoNegocioException(
                "No se puede eliminar el cliente porque tiene solicitudes asociadas"
            );
        }
        clienteRepository.delete(cliente);
    }

    private Cliente buscarEntidad(Long id) {
        return clienteRepository.findById(id)
            .orElseThrow(() -> new RecursoNoEncontradoException("No existe el cliente con id " + id));
    }

    private void aplicar(Cliente cliente, ClienteRequest request) {
        cliente.setNombre(request.nombre().trim());
        cliente.setCorreo(request.correo().trim().toLowerCase());
        cliente.setTelefono(request.telefono() == null || request.telefono().isBlank()
            ? null : request.telefono().trim());
    }

    private ClienteResponse toResponse(Cliente cliente) {
        return new ClienteResponse(
            cliente.getId(), cliente.getNombre(), cliente.getCorreo(),
            cliente.getTelefono(), cliente.getFechaCreacion()
        );
    }
}
