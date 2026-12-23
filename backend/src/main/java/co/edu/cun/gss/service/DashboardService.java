package co.edu.cun.gss.service;

import co.edu.cun.gss.domain.enums.EstadoSolicitud;
import co.edu.cun.gss.dto.DashboardResponse;
import co.edu.cun.gss.repository.ClienteRepository;
import co.edu.cun.gss.repository.SolicitudRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DashboardService {

    private final ClienteRepository clienteRepository;
    private final SolicitudRepository solicitudRepository;

    public DashboardService(ClienteRepository clienteRepository, SolicitudRepository solicitudRepository) {
        this.clienteRepository = clienteRepository;
        this.solicitudRepository = solicitudRepository;
    }

    @Transactional(readOnly = true)
    public DashboardResponse obtenerResumen() {
        return new DashboardResponse(
            clienteRepository.count(),
            solicitudRepository.count(),
            solicitudRepository.countByEstado(EstadoSolicitud.ABIERTA),
            solicitudRepository.countByEstado(EstadoSolicitud.EN_PROCESO),
            solicitudRepository.countByEstado(EstadoSolicitud.RESUELTA),
            solicitudRepository.countByEstado(EstadoSolicitud.CANCELADA)
        );
    }
}
