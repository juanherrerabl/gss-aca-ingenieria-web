package co.edu.cun.gss.service;

import co.edu.cun.gss.domain.Cliente;
import co.edu.cun.gss.domain.Solicitud;
import co.edu.cun.gss.domain.enums.EstadoSolicitud;
import co.edu.cun.gss.domain.enums.PrioridadSolicitud;
import co.edu.cun.gss.dto.SolicitudRequest;
import co.edu.cun.gss.dto.SolicitudResponse;
import co.edu.cun.gss.exception.RecursoNoEncontradoException;
import co.edu.cun.gss.repository.ClienteRepository;
import co.edu.cun.gss.repository.SolicitudRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class SolicitudService {

    private final SolicitudRepository solicitudRepository;
    private final ClienteRepository clienteRepository;

    public SolicitudService(SolicitudRepository solicitudRepository, ClienteRepository clienteRepository) {
        this.solicitudRepository = solicitudRepository;
        this.clienteRepository = clienteRepository;
    }

    @Transactional(readOnly = true)
    public List<SolicitudResponse> listar(EstadoSolicitud estado, PrioridadSolicitud prioridad) {
        List<Solicitud> solicitudes;
        if (estado != null && prioridad != null) {
            solicitudes = solicitudRepository.findByEstadoAndPrioridad(estado, prioridad);
        } else if (estado != null) {
            solicitudes = solicitudRepository.findByEstado(estado);
        } else if (prioridad != null) {
            solicitudes = solicitudRepository.findByPrioridad(prioridad);
        } else {
            solicitudes = solicitudRepository.findAll();
        }
        return solicitudes.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public SolicitudResponse obtener(Long id) {
        return toResponse(buscarSolicitud(id));
    }

    public SolicitudResponse crear(SolicitudRequest request) {
        Cliente cliente = buscarCliente(request.clienteId());
        Solicitud solicitud = new Solicitud();
        aplicar(solicitud, request, cliente);
        return toResponse(solicitudRepository.save(solicitud));
    }

    public SolicitudResponse actualizar(Long id, SolicitudRequest request) {
        Solicitud solicitud = buscarSolicitud(id);
        Cliente cliente = buscarCliente(request.clienteId());
        aplicar(solicitud, request, cliente);
        return toResponse(solicitudRepository.save(solicitud));
    }

    public void eliminar(Long id) {
        solicitudRepository.delete(buscarSolicitud(id));
    }

    @Transactional(readOnly = true)
    public long contar() {
        return solicitudRepository.count();
    }

    private Solicitud buscarSolicitud(Long id) {
        return solicitudRepository.findById(id)
            .orElseThrow(() -> new RecursoNoEncontradoException("No existe la solicitud con id " + id));
    }

    private Cliente buscarCliente(Long id) {
        return clienteRepository.findById(id)
            .orElseThrow(() -> new RecursoNoEncontradoException("No existe el cliente con id " + id));
    }

    private void aplicar(Solicitud solicitud, SolicitudRequest request, Cliente cliente) {
        solicitud.setTitulo(request.titulo().trim());
        solicitud.setDescripcion(request.descripcion() == null ? null : request.descripcion().trim());
        solicitud.setEstado(request.estado());
        solicitud.setPrioridad(request.prioridad());
        solicitud.setCliente(cliente);
    }

    private SolicitudResponse toResponse(Solicitud solicitud) {
        return new SolicitudResponse(
            solicitud.getId(), solicitud.getTitulo(), solicitud.getDescripcion(),
            solicitud.getEstado(), solicitud.getPrioridad(),
            solicitud.getCliente().getId(), solicitud.getCliente().getNombre(),
            solicitud.getFechaCreacion(), solicitud.getFechaActualizacion()
        );
    }
}
